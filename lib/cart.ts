const domain = process.env.SHOPIFY_STORE_DOMAIN!;
const storefrontToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN!;
const storefrontVersion =
  process.env.SHOPIFY_STOREFRONT_API_VERSION ??
  process.env.SHOPIFY_API_VERSION ??
  "2025-10";

type Money = {
  amount: string;
  currencyCode: string;
};

type StorefrontCartLineNode = {
  id: string;
  quantity: number;
  cost: {
    totalAmount: Money;
  };
  merchandise: {
    id: string;
    title: string;
    image?: {
      url?: string | null;
      altText?: string | null;
    } | null;
    price: Money;
    product: {
      title: string;
      handle: string;
      featuredImage?: {
        url?: string | null;
        altText?: string | null;
      } | null;
    };
  };
};

type StorefrontCart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: {
    totalAmount: Money;
  };
  lines: {
    edges: Array<{
      node: StorefrontCartLineNode;
    }>;
  };
};

export type CartLine = {
  id: string;
  merchandiseId: string;
  title: string;
  variantTitle: string;
  handle: string;
  image: string;
  quantity: number;
  price: string;
  lineTotal: string;
  currencyCode: string;
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  total: string;
  currencyCode: string;
  lines: CartLine[];
};

const CART_FRAGMENT = `
  fragment CartFields on Cart {
    id
    checkoutUrl
    totalQuantity
    cost {
      totalAmount {
        amount
        currencyCode
      }
    }
    lines(first: 50) {
      edges {
        node {
          id
          quantity
          cost {
            totalAmount {
              amount
              currencyCode
            }
          }
          merchandise {
            ... on ProductVariant {
              id
              title
              image {
                url
                altText
              }
              price {
                amount
                currencyCode
              }
              product {
                title
                handle
                featuredImage {
                  url
                  altText
                }
              }
            }
          }
        }
      }
    }
  }
`;

function assertNoUserErrors(
  userErrors: Array<{ field?: string[] | null; message: string }> | undefined
) {
  if (userErrors?.length) {
    throw new Error(userErrors.map((error) => error.message).join("; "));
  }
}

function toStorefrontVariantId(variantId: string) {
  if (variantId.startsWith("gid://shopify/ProductVariant/")) {
    return variantId;
  }

  return `gid://shopify/ProductVariant/${variantId}`;
}

function normalizeCart(cart: StorefrontCart): Cart {
  const total = cart.cost.totalAmount;

  return {
    id: cart.id,
    checkoutUrl: cart.checkoutUrl,
    totalQuantity: cart.totalQuantity,
    total: total.amount,
    currencyCode: total.currencyCode,
    lines: cart.lines.edges.map(({ node }) => {
      const merchandise = node.merchandise;
      const image =
        merchandise.image?.url ?? merchandise.product.featuredImage?.url ?? "";

      return {
        id: node.id,
        merchandiseId: merchandise.id,
        title: merchandise.product.title,
        variantTitle: merchandise.title,
        handle: merchandise.product.handle,
        image,
        quantity: node.quantity,
        price: merchandise.price.amount,
        lineTotal: node.cost.totalAmount.amount,
        currencyCode: node.cost.totalAmount.currencyCode,
      };
    }),
  };
}

export async function storefrontFetch<T>(
  query: string,
  variables: Record<string, unknown> = {}
): Promise<T> {
  if (!storefrontToken) {
    throw new Error("Missing SHOPIFY_STOREFRONT_ACCESS_TOKEN.");
  }

  const res = await fetch(
    `https://${domain}/api/${storefrontVersion}/graphql.json`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": storefrontToken,
      },
      body: JSON.stringify({
        query,
        variables,
      }),
    }
  );

  const json = await res.json();

  if (!res.ok || json.errors?.length) {
    throw new Error(JSON.stringify(json.errors ?? json, null, 2));
  }

  return json.data;
}

export async function getCart(cartId: string): Promise<Cart | null> {
  const data = await storefrontFetch<{ cart: StorefrontCart | null }>(
    `
      ${CART_FRAGMENT}
      query GetCart($cartId: ID!) {
        cart(id: $cartId) {
          ...CartFields
        }
      }
    `,
    { cartId }
  );

  return data.cart ? normalizeCart(data.cart) : null;
}

export async function addToCart({
  cartId,
  merchandiseId,
  quantity = 1,
}: {
  cartId?: string;
  merchandiseId: string;
  quantity?: number;
}): Promise<Cart> {
  const lines = [
    {
      merchandiseId: toStorefrontVariantId(merchandiseId),
      quantity,
    },
  ];

  if (!cartId) {
    const data = await storefrontFetch<{
      cartCreate: {
        cart: StorefrontCart;
        userErrors: Array<{ field?: string[] | null; message: string }>;
      };
    }>(
      `
        ${CART_FRAGMENT}
        mutation CreateCart($lines: [CartLineInput!]) {
          cartCreate(input: { lines: $lines }) {
            cart {
              ...CartFields
            }
            userErrors {
              field
              message
            }
          }
        }
      `,
      { lines }
    );

    assertNoUserErrors(data.cartCreate.userErrors);
    return normalizeCart(data.cartCreate.cart);
  }

  const data = await storefrontFetch<{
    cartLinesAdd: {
      cart: StorefrontCart;
      userErrors: Array<{ field?: string[] | null; message: string }>;
    };
  }>(
    `
      ${CART_FRAGMENT}
      mutation AddCartLines($cartId: ID!, $lines: [CartLineInput!]!) {
        cartLinesAdd(cartId: $cartId, lines: $lines) {
          cart {
            ...CartFields
          }
          userErrors {
            field
            message
          }
        }
      }
    `,
    { cartId, lines }
  );

  assertNoUserErrors(data.cartLinesAdd.userErrors);
  return normalizeCart(data.cartLinesAdd.cart);
}

export async function updateCartQuantity({
  cartId,
  lineId,
  quantity,
}: {
  cartId: string;
  lineId: string;
  quantity: number;
}): Promise<Cart> {
  if (quantity <= 0) {
    return removeFromCart({ cartId, lineId });
  }

  const data = await storefrontFetch<{
    cartLinesUpdate: {
      cart: StorefrontCart;
      userErrors: Array<{ field?: string[] | null; message: string }>;
    };
  }>(
    `
      ${CART_FRAGMENT}
      mutation UpdateCartLines($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
        cartLinesUpdate(cartId: $cartId, lines: $lines) {
          cart {
            ...CartFields
          }
          userErrors {
            field
            message
          }
        }
      }
    `,
    {
      cartId,
      lines: [{ id: lineId, quantity }],
    }
  );

  assertNoUserErrors(data.cartLinesUpdate.userErrors);
  return normalizeCart(data.cartLinesUpdate.cart);
}

export async function removeFromCart({
  cartId,
  lineId,
}: {
  cartId: string;
  lineId: string;
}): Promise<Cart> {
  const data = await storefrontFetch<{
    cartLinesRemove: {
      cart: StorefrontCart;
      userErrors: Array<{ field?: string[] | null; message: string }>;
    };
  }>(
    `
      ${CART_FRAGMENT}
      mutation RemoveCartLines($cartId: ID!, $lineIds: [ID!]!) {
        cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
          cart {
            ...CartFields
          }
          userErrors {
            field
            message
          }
        }
      }
    `,
    {
      cartId,
      lineIds: [lineId],
    }
  );

  assertNoUserErrors(data.cartLinesRemove.userErrors);
  return normalizeCart(data.cartLinesRemove.cart);
}
