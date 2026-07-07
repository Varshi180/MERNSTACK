import { useState, useEffect } from "react";
import { createOrder, updateOrder } from "../services/order.service";
import { getUsers } from "../services/user.service";
import { getProducts } from "../services/product.service";

const initialState = {
    user: "",
    product: "",
    quantity: "",
    products: [],
};

export default function OrderForm({
    selectedOrder,
    setSelectedOrder,
    fetchOrders,
}) {
    const [formData, setFormData] = useState(initialState);
    const [users, setUsers] = useState([]);
    const [products, setProducts] = useState([]);

    useEffect(() => {
        async function fetchData() {
            try {
                const userRes = await getUsers();
                const productRes = await getProducts();

                setUsers(userRes.data.data);
                console.log("Products:", productRes.data);
                setProducts(productRes.data.data);
            } catch (error) {
                console.log(error);
            }
        }

        fetchData();
    }, []);

    useEffect(() => {
        if (selectedOrder) {
            setFormData({
                user: selectedOrder.user?._id || selectedOrder.user,
                product: "",
                quantity: "",
                products: selectedOrder.products.map((item) => ({
                    product: item.product._id || item.product,
                    quantity: item.quantity,
                })),
            });
        } else {
            setFormData(initialState);
        }
    }, [selectedOrder]);

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    function handleAddProduct() {
        if (!formData.product || !formData.quantity) return;

        setFormData((prev) => ({
            ...prev,
            products: [
                ...prev.products,
                {
                    product: prev.product,
                    quantity: Number(prev.quantity),
                },
            ],
            product: "",
            quantity: "",
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();

        const orderData = {
            user: formData.user,
            products: formData.products,
        };

        try {
            if (selectedOrder) {
                await updateOrder(selectedOrder._id, orderData);
            } else {
                await createOrder(orderData);
            }

            await fetchOrders();
            setFormData(initialState);
            setSelectedOrder(null);
        } catch (error) {
            console.log(error);
        }
    }

    function handleCancel() {
        setFormData(initialState);
        setSelectedOrder(null);
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white p-4 mb-5">

            <div className="mb-3">
                <label>User</label>
                <select
                    name="user"
                    value={formData.user}
                    onChange={handleChange}
                    className="border w-full p-2"
                >
                    <option value="">Select User</option>

                    {users.map((user) => (
                        <option key={user._id} value={user._id}>
                            {user.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="mb-3">
                <label>Product</label>
                <select
                    name="product"
                    value={formData.product}
                    onChange={handleChange}
                    className="border w-full p-2"
                >
                    <option value="">Select Product</option>

                    {products
            .filter(
                (product) =>
                    product.name && // ignore empty names
                    !formData.products.some(
                        (p) => p.product === product._id
                    )
            )
            .map((product) => (
                <option
                    key={product._id}
                    value={product._id}
                >
                    {product.name}
                </option>
            ))}
                        </select>
            </div>

            <div className="mb-3">
                <label>Quantity</label>
                <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    className="border w-full p-2"
                />
            </div>

            <button
                type="button"
                onClick={handleAddProduct}
                className="border px-4 py-2 mb-4"
            >
                + Add Product
            </button>

            <div className="mb-4">
                {formData.products.map((item, index) => {
                    const selectedProduct = products.find(
                        (p) => p._id === item.product
                    );

                    return (
                        <div
                            key={index}
                            className="flex justify-between items-center border p-2 mb-2"
                        >
                            <div>
                               <div>
                                    {selectedProduct?.name}
                                </div>
                                <div>
                                    Quantity : {item.quantity}
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        products:
                                            prev.products.filter(
                                                (_, i) =>
                                                    i !== index
                                            ),
                                    }))
                                }
                                className="border px-2 py-1"
                            >
                                Remove
                            </button>
                        </div>
                    );
                })}
            </div>

            <div className="flex gap-2">
                <button
                    type="submit"
                    className="border px-4 py-2 hover:bg-gray-100"
                >
                    {selectedOrder
                        ? "Update Order"
                        : "Create Order"}
                </button>

                {selectedOrder && (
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