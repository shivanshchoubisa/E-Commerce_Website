import React, { useState } from "react";
import styled from "styled-components";
import TextInput from "../components/TextInput";
import Button from "../components/Button";
import { addProducts } from "../api";
import { useDispatch } from "react-redux";
import { openSnackbar } from "../redux/reducers/snackbarSlice";

const Container = styled.div`
  max-width: 800px;
  margin: 40px auto;
  padding: 20px;
`;

const Title = styled.h1`
  font-size: 32px;
  font-weight: 800;
  color: ${({ theme }) => theme.primary};
  margin-bottom: 30px;
`;

const Form = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  background: ${({ theme }) => theme.card};
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const PriceRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 15px;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  margin-bottom: 8px;
  display: block;
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 12px;
  border: 2px solid ${({ theme }) => theme.text_secondary + 20};
  border-radius: 8px;
  font-size: 16px;
  font-family: inherit;
  background: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text_primary};
  resize: vertical;
  min-height: 100px;
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.primary};
  }
`;

const TagsInput = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
`;

const Tag = styled.div`
  background: ${({ theme }) => theme.primary + 20};
  color: ${({ theme }) => theme.primary};
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const TagInput = styled.input`
  flex: 1;
  padding: 8px;
  border: 2px solid ${({ theme }) => theme.text_secondary + 20};
  border-radius: 8px;
  font-size: 14px;
  background: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text_primary};
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.primary};
  }
`;

const RemoveButton = styled.span`
  cursor: pointer;
  font-weight: bold;
  &:hover {
    opacity: 0.7;
  }
`;

const AddProduct = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    name: "",
    desc: "",
    img: "",
    price: {
      org: "",
      mrp: "",
      off: "",
    },
    sizes: [],
    category: [],
  });

  const [sizeInput, setSizeInput] = useState("");
  const [categoryInput, setCategoryInput] = useState("");

  const handleChange = (field, value) => {
    if (field.includes(".")) {
      const [parent, child] = field.split(".");
      setFormData((prev) => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  const addSize = () => {
    if (sizeInput.trim() && !formData.sizes.includes(sizeInput.trim())) {
      setFormData((prev) => ({
        ...prev,
        sizes: [...prev.sizes, sizeInput.trim()],
      }));
      setSizeInput("");
    }
  };

  const removeSize = (size) => {
    setFormData((prev) => ({
      ...prev,
      sizes: prev.sizes.filter((s) => s !== size),
    }));
  };

  const addCategory = () => {
    if (categoryInput.trim() && !formData.category.includes(categoryInput.trim())) {
      setFormData((prev) => ({
        ...prev,
        category: [...prev.category, categoryInput.trim()],
      }));
      setCategoryInput("");
    }
  };

  const removeCategory = (cat) => {
    setFormData((prev) => ({
      ...prev,
      category: prev.category.filter((c) => c !== cat),
    }));
  };

  const handleSubmit = async () => {
    // Validation
    if (!formData.title || !formData.name || !formData.desc || !formData.img) {
      dispatch(
        openSnackbar({
          message: "Please fill in all required fields",
          severity: "error",
        })
      );
      return;
    }

    if (!formData.price.org || !formData.price.mrp) {
      dispatch(
        openSnackbar({
          message: "Please enter both original price and MRP",
          severity: "error",
        })
      );
      return;
    }

    if (formData.sizes.length === 0) {
      dispatch(
        openSnackbar({
          message: "Please add at least one size",
          severity: "error",
        })
      );
      return;
    }

    if (formData.category.length === 0) {
      dispatch(
        openSnackbar({
          message: "Please add at least one category",
          severity: "error",
        })
      );
      return;
    }

    setLoading(true);

    const productData = [
      {
        title: formData.title,
        name: formData.name,
        desc: formData.desc,
        img: formData.img,
        price: {
          org: parseFloat(formData.price.org),
          mrp: parseFloat(formData.price.mrp),
          off: parseFloat(formData.price.off) || 0,
        },
        sizes: formData.sizes,
        category: formData.category,
      },
    ];

    try {
      const res = await addProducts(productData);
      dispatch(
        openSnackbar({
          message: "Product added successfully!",
          severity: "success",
        })
      );
      // Reset form
      setFormData({
        title: "",
        name: "",
        desc: "",
        img: "",
        price: {
          org: "",
          mrp: "",
          off: "",
        },
        sizes: [],
        category: [],
      });
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "Failed to add product";
      dispatch(
        openSnackbar({
          message: errorMessage,
          severity: "error",
        })
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <Title>Add New Product</Title>
      <Form>
        <TextInput
          label="Product Title *"
          placeholder="e.g., Classic White T-Shirt"
          value={formData.title}
          handelChange={(e) => handleChange("title", e.target.value)}
        />

        <TextInput
          label="Product Name *"
          placeholder="e.g., Premium Cotton T-Shirt"
          value={formData.name}
          handelChange={(e) => handleChange("name", e.target.value)}
        />

        <div>
          <Label>Description *</Label>
          <TextArea
            placeholder="Enter product description..."
            value={formData.desc}
            onChange={(e) => handleChange("desc", e.target.value)}
          />
        </div>

        <TextInput
          label="Image URL *"
          placeholder="https://example.com/image.jpg"
          value={formData.img}
          handelChange={(e) => handleChange("img", e.target.value)}
        />

        <PriceRow>
          <TextInput
            label="Original Price ($) *"
            placeholder="29.99"
            type="number"
            value={formData.price.org}
            handelChange={(e) => handleChange("price.org", e.target.value)}
          />
          <TextInput
            label="MRP ($) *"
            placeholder="39.99"
            type="number"
            value={formData.price.mrp}
            handelChange={(e) => handleChange("price.mrp", e.target.value)}
          />
          <TextInput
            label="Discount (%)"
            placeholder="25"
            type="number"
            value={formData.price.off}
            handelChange={(e) => handleChange("price.off", e.target.value)}
          />
        </PriceRow>

        <div>
          <Label>Sizes *</Label>
          <div style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
            <TagInput
              placeholder="Enter size (e.g., S, M, L)"
              value={sizeInput}
              onChange={(e) => setSizeInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addSize();
                }
              }}
            />
            <Button text="Add" onClick={addSize} />
          </div>
          <TagsInput>
            {formData.sizes.map((size) => (
              <Tag key={size}>
                {size}
                <RemoveButton onClick={() => removeSize(size)}>×</RemoveButton>
              </Tag>
            ))}
          </TagsInput>
        </div>

        <div>
          <Label>Categories *</Label>
          <div style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
            <TagInput
              placeholder="Enter category (e.g., Men, Clothing)"
              value={categoryInput}
              onChange={(e) => setCategoryInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addCategory();
                }
              }}
            />
            <Button text="Add" onClick={addCategory} />
          </div>
          <TagsInput>
            {formData.category.map((cat) => (
              <Tag key={cat}>
                {cat}
                <RemoveButton onClick={() => removeCategory(cat)}>×</RemoveButton>
              </Tag>
            ))}
          </TagsInput>
        </div>

        <Button
          text="Add Product"
          onClick={handleSubmit}
          isLoading={loading}
          full
        />
      </Form>
    </Container>
  );
};

export default AddProduct;

