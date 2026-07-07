export default function OrderCard({ data, onDelete, onEdit }) {
    return (
        <div className="flex justify-between items-center px-4 py-4 bg-white border rounded mb-2">
            <div>
                <div className="font-semibold">
                    {data.user?.name}
                </div>

                {data.products.map((item, index) => (
                    <div key={index}>
                        <div>
                            Product: {item.product?.name || "Product not found"}
                        </div>

                        <div>
                            Quantity: {item.quantity}
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex gap-2">
                <button
                    className="border px-4 py-2"
                    onClick={() => onEdit(data._id)}
                >
                    Edit
                </button>

                <button
                    className="border px-4 py-2"
                    onClick={() => onDelete(data._id)}
                >
                    Delete
                </button>
            </div>
        </div>
    );
}