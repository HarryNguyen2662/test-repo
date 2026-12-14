import { useEffect } from "react";
import { API_URL } from "../constants";
import { I18N } from "../constants/i18n";
import type { CartItem, products } from "../types/hello";
import { Container, DefaultButton, Title } from "./components";

// Read the description as plain text so no markup from the data is injected
const paragraphs = (html: string) =>
  [
    ...new DOMParser().parseFromString(html, "text/html").body.children,
  ].map((element) => element.textContent);

interface Props {
  product: products;
  onBuy: (item: CartItem) => void;
}

export const ProductDetail = ({ product, onBuy }: Props) => {
  useEffect(() => {
    document.documentElement.scrollTop = 0;
  }, [product.id]);

  return (
    <Container>
      <a href="#">{I18N.BACK}</a>
      <Title>{product.title}</Title>
      {product.images.map((image) => (
        <img key={image.src} src={image.src} alt={product.title} width={300} />
      ))}
      {paragraphs(product.body_html).map((text, index) => (
        <p key={index}>{text}</p>
      ))}
      <p>
        {I18N.VENDOR}: {product.vendor}
      </p>
      <p>
        {I18N.TYPE}: {product.product_type}
      </p>
      <p>
        {I18N.PRICE}: ${product.variants[0]?.price}
      </p>
      <p>
        {I18N.SIZES}:{" "}
        {product.variants
          .map((v) => (v.available ? v.title : `${v.title} (${I18N.SOLD_OUT})`))
          .join(", ")}
      </p>
      <p>
        {I18N.TAGS}: {product.tags.join(", ")}
      </p>
      <p>
        {I18N.PUBLISHED}: {new Date(product.published_at).toLocaleDateString()}
      </p>
      <p>
        {product.variants
          .filter((v) => v.available)
          .map((v) => (
            <DefaultButton
              key={v.id}
              onClick={() =>
                onBuy({ title: product.title, size: v.title, price: v.price })
              }
            >
              {I18N.BUY} {v.title}
            </DefaultButton>
          ))}
      </p>
      <a
        href={`${API_URL}products/${product.handle}`}
        target="_blank"
        rel="noreferrer"
      >
        {I18N.VIEW_ON_STORE}
      </a>
    </Container>
);
};
