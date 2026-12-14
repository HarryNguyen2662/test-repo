import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { API_URL } from "../constants";
import { I18N } from "../constants/i18n";
import type { CartItem, products } from "../types/hello";
import {
  Container,
  EmptyBox,
  ErrorBox,
  FilterRow,
  SearchInput,
  Select,
  Spinner,
  Title,
} from "./components";
import { Checkout } from "./Checkout";
import { ProductDetail } from "./ProductDetail";
import { useEffect, useState } from "react";

const fetchProducts = async () => {
  const response = await axios.get<{ products: products[] }>(
    `${API_URL}products.json`
  );
  return response.data.products;
};

const unique = (values: string[]) => [...new Set(values)].sort();
export const StorePage = () => {
  const {
    data: allProducts = [],
    isPending,
    isError,
  } = useQuery({ queryKey: ["products"], queryFn: fetchProducts });
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [size, setSize] = useState("");
  const [tag, setTag] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  if (isPending || isError) {
    return (
      <Container>
        <Title>{I18N.PAGE_TITLE}</Title>
        {isPending ? (
          <Spinner />
        ) : (
          <ErrorBox role="alert">{I18N.SOMETHING_WENT_WRONG}</ErrorBox>
        )}
      </Container>
    );
  }

  const types = unique(allProducts.map((product) => product.product_type));
  const sizes = [
    ...new Set(allProducts.flatMap((p) => p.variants.map((v) => v.title))),
  ];
  const tags = unique(allProducts.flatMap((product) => product.tags));

  if (hash === "#checkout") {
    return (
      <Checkout
        cart={cart}
        onRemove={(index) => setCart(cart.filter((_, i) => i !== index))}
        onOrder={() => setCart([])}
      />
    );
  }

  const cartLink = (
    <a href="#checkout">
      {I18N.CART} ({cart.length})
    </a>
  );

  const selected = allProducts.find((p) => `#${p.handle}` === hash);
  if (selected) {
    return (
      <>
        <Container>{cartLink}</Container>
        <ProductDetail
          product={selected}
          onBuy={(item) => setCart([...cart, item])}
        />
      </>
    );
  }

  const filtered = allProducts.filter(
    (product) =>
      product.title.toLowerCase().includes(search.trim().toLowerCase()) &&
      (!type || product.product_type === type) &&
      (!size || product.variants.some((v) => v.title === size)) &&
      (!tag || product.tags.includes(tag))
  );

  const dropdowns = [
    { label: I18N.ALL_TYPES, value: type, onChange: setType, options: types },
    { label: I18N.ALL_SIZES, value: size, onChange: setSize, options: sizes },
    { label: I18N.ALL_TAGS, value: tag, onChange: setTag, options: tags },
  ];

  return (
    <Container>
      <Title>{I18N.PAGE_TITLE}</Title>
      <p>{cartLink}</p>
      <FilterRow>
        <SearchInput
          placeholder={I18N.SEARCH_PLACEHOLDER}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {dropdowns.map(({ label, value, onChange, options }) => (
          <Select
            key={label}
            aria-label={label}
            value={value}
            onChange={(e) => onChange(e.target.value)}
          >
            <option value="">{label}</option>
            {options.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </Select>
        ))}
      </FilterRow>
      {filtered.length === 0 && <EmptyBox>{I18N.NO_PRODUCTS}</EmptyBox>}
      {filtered.map((product) => (
        <div key={product.id}>
          <Title>
            <a href={`#${product.handle}`}>{product.title}</a>
          </Title>
          {product.images[0] && (
            <img src={product.images[0].src} alt={product.title} width={300} />
          )}
        </div>
      ))}
    </Container>
  );
};


