import React, { useEffect, useState } from "react";
import styled from "styled-components";
import ProductCard from "../components/cards/ProductCard";
import { getFavourite } from "../api";
import { CircularProgress } from "@mui/material";
import { useDispatch } from "react-redux";
import { openSnackbar } from "../redux/reducers/snackbarSlice";

const Container = styled.div`
  padding: 20px 30px;
  padding-bottom: 200px;
  height: 100%;
  overflow-y: scroll;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 30px;
  @media (max-width: 768px) {
    padding: 20px 12px;
  }
  background: ${({ theme }) => theme.bg};
`;
const Section = styled.div`
  max-width: 1400px;
  padding: 32px 16px;
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

const Title = styled.div`
  font-size: 28px;
  font-weight: 500;
  display: flex;
  justify-content: ${({ center }) => (center ? "center" : "space-between")};
  align-items: center;
`;

const CardWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  justify-content: center;
  @media (max-width: 750px) {
    gap: 14px;
  }
`;

const Favourite = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);

  const getProducts = async () => {
    setLoading(true);
    const token = localStorage.getItem("krist-app-token");
    
    if (!token) {
      dispatch(
        openSnackbar({
          message: "Please login to view favorites",
          severity: "error",
        })
      );
      setLoading(false);
      return;
    }

    try {
      const res = await getFavourite(token);
      const favorites = res.data || [];
      
      // Log for debugging
      console.log("Favorites data:", favorites);
      if (favorites.length > 0) {
        console.log("First favorite product:", favorites[0]);
        console.log("First favorite image:", favorites[0]?.img);
      }
      
      setProducts(favorites);
    } catch (err) {
      console.error("Error fetching favorites:", err);
      dispatch(
        openSnackbar({
          message: err.response?.data?.message || "Failed to load favorites",
          severity: "error",
        })
      );
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);
  return (
    <Container>
      <Section>
        <Title>Your favourites</Title>
        <CardWrapper>
          {loading ? (
            <CircularProgress />
          ) : (
            <>
              {products.length === 0 ? (
                <div style={{ textAlign: "center", padding: "40px", color: "gray" }}>
                  <p>No favorite products yet.</p>
                  <p style={{ marginTop: "10px", fontSize: "14px" }}>
                    Add products to favorites from the shop page.
                  </p>
                </div>
              ) : (
                <CardWrapper>
                  {products.map((product) => (
                    <ProductCard key={product?._id || Math.random()} product={product} />
                  ))}
                </CardWrapper>
              )}
            </>
          )}
        </CardWrapper>
      </Section>
    </Container>
  );
};

export default Favourite;
