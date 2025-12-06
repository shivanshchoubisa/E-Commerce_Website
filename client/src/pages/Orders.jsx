import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { CircularProgress } from "@mui/material";
import { getOrders } from "../api";
import { useDispatch } from "react-redux";
import { openSnackbar } from "../redux/reducers/snackbarSlice";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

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
  width: 100%;
  padding: 32px 16px;
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

const Title = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  text-align: center;
`;

const OrderCard = styled.div`
  background: ${({ theme }) => theme.card};
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const OrderHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
`;

const OrderId = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
`;

const OrderDate = styled.div`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
`;

const OrderTotal = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: ${({ theme }) => theme.primary};
`;

const OrderAddress = styled.div`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
  margin-top: 8px;
`;

const ProductsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 12px;
`;

const ProductItem = styled.div`
  font-size: 14px;
  color: ${({ theme }) => theme.text_primary};
  padding: 8px;
  background: ${({ theme }) => theme.bg};
  border-radius: 6px;
`;

const Orders = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState([]);

  const getOrdersData = async () => {
    setLoading(true);
    const token = localStorage.getItem("krist-app-token");
    
    if (!token) {
      dispatch(
        openSnackbar({
          message: "Please login to view your orders",
          severity: "error",
        })
      );
      setLoading(false);
      return;
    }

    try {
      const res = await getOrders(token);
      setOrders(res.data || []);
    } catch (err) {
      console.error("Error fetching orders:", err);
      dispatch(
        openSnackbar({
          message: err.response?.data?.message || "Failed to load orders",
          severity: "error",
        })
      );
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getOrdersData();
  }, []);

  return (
    <Container>
      <Section>
        <Title>Your Orders</Title>
        {loading ? (
          <div style={{ display: "flex", justifyContent: "center", padding: "40px" }}>
            <CircularProgress />
          </div>
        ) : orders.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px", color: "gray" }}>
            <p>No orders found.</p>
            <p style={{ marginTop: "10px", fontSize: "14px" }}>
              Start shopping to see your orders here.
            </p>
            <div style={{ marginTop: "20px" }}>
              <Button text="Go Shopping" onClick={() => navigate("/shop")} />
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", width: "100%" }}>
            {orders.map((order) => (
              <OrderCard key={order._id}>
                <OrderHeader>
                  <div>
                    <OrderId>Order #{order._id?.slice(-8).toUpperCase()}</OrderId>
                    <OrderDate>
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })
                        : "Date not available"}
                    </OrderDate>
                  </div>
                  <OrderTotal>${order.total_amount?.toFixed(2) || "0.00"}</OrderTotal>
                </OrderHeader>
                {order.address && (
                  <OrderAddress>
                    <strong>Delivery Address:</strong> {order.address}
                  </OrderAddress>
                )}
                {order.products && order.products.length > 0 && (
                  <ProductsList>
                    <strong>Products ({order.products.length}):</strong>
                    {order.products.map((product, index) => (
                      <ProductItem key={index}>
                        {product.title || product.name || `Product ${index + 1}`}
                        {product.quantity && ` x${product.quantity}`}
                      </ProductItem>
                    ))}
                  </ProductsList>
                )}
              </OrderCard>
            ))}
          </div>
        )}
      </Section>
    </Container>
  );
};

export default Orders;

