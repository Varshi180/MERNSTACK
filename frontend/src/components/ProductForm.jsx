import { useState, useEffect } from "react";
import { createProduct, updateProduct } from "../services/product.service.js";

const initialState = {
    name: "",
    product_type: "",
    product_id: "",
};

export default function ProductForm({
    selectedProduct,
    setSelectedProduct,
    fetchProducts,
}) {
    const [formData, setFormData] = useState(initialState);

    useEffect(() => {
        if (selectedProduct) {
            setFormData({
                name: selectedProduct.name,
                product_type: selectedProduct.product_type,
                product_id: selectedProduct.product_id,
            });
        } else {
            setFormData(initialState);
        }
    }, [selectedProduct]);

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            if (selectedProduct) {
                await updateProduct(selectedProduct._id, formData);
            } else {
                await createProduct(formData);
            }

            await fetchProducts();
            setFormData(initialState);
            setSelectedProduct(null);
        } catch (error) {
            console.error(error);
        }
    }

    function handleCancel() {
        setFormData(initialState);
        setSelectedProduct(null);
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white p-4 mb-5">
            <div className="mb-3">
                <label>Name</label>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="border w-full p-2"
                />
            </div>

            <div className="mb-3">
                <label>product_type</label>
                <input
                    type="text"
                    name="product_type"
                    value={formData.product_type}
                    onChange={handleChange}
                    className="border w-full p-2"
                />
            </div>

            <div className="mb-3">
                <label>product_id</label>
                <input
                    type="number"
                    name="product_id"
                    value={formData.product_id}
                    onChange={handleChange}
                    className="border w-full p-2"
                />
            </div>

            <div className="flex gap-2">
                <button
                    type="submit"
                    className="border px-4 py-2 hover:bg-gray-100"
                >
                    {selectedProduct ? "Update Product" : "Create Product"}
                </button>

                {selectedProduct && (
                    <button
                        type="button"
                        onClick={handleCancel}
                        className="border px-4 py-2 hover:bg-gray-100"
                    >
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}