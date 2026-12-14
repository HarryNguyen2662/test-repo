import { useState } from "react";
import { I18N } from "../constants/i18n";
import type { CartItem } from "../types/hello";
import {
  ClearButton,
  Container,
  EmptyBox,
  SearchButton,
  SearchInput,
  Title,
} from "./components";

interface Props {
  cart: CartItem[];
  onRemove: (index: number) => void;
  onOrder: () => void;
}

const fields = [
  { label: I18N.NAME, type: "text" },
  { label: I18N.EMAIL, type: "email" },
  { label: I18N.ADDRESS, type: "text" },
];

export const Checkout = ({ cart, onRemove, onOrder }: Props) => {
  const [ordered, setOrdered] = useState(false);
  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);

  return (
    <Container>
      <a href="#">{I18N.BACK}</a>
      <Title>{I18N.CHECKOUT}</Title>
      {ordered ? (
        <p>{I18N.ORDER_PLACED}</p>
      ) : cart.length === 0 ? (
        <EmptyBox>{I18N.EMPTY_CART}</EmptyBox>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setOrdered(true);
            onOrder();
          }}
        >
          {cart.map((item, index) => (
            <p key={index}>
              {item.title} ({item.size}): ${item.price}{" "}
              <ClearButton type="button" onClick={() => onRemove(index)}>
                {I18N.REMOVE}
              </ClearButton>
            </p>
          ))}
          <Title>
            {I18N.TOTAL}: ${total.toFixed(2)}
          </Title>
          {fields.map(({ label, type }) => (
            <p key={label}>
              <SearchInput
                type={type}
                aria-label={label}
                placeholder={label}
                required
              />
            </p>
          ))}
          <SearchButton type="submit">{I18N.PLACE_ORDER}</SearchButton>
        </form>
      )}
    </Container>
  );
};
