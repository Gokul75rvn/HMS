function InventoryManagement() {
  const [inventory, setInventory] = React.useState([
    { id: 1, item: 'Surgical Masks', category: 'PPE', quantity: 5000, reorderLevel: 1000, supplier: 'MedSupply Co' },
    { id: 2, item: 'Syringes', category: 'Medical Supplies', quantity: 800, reorderLevel: 500, supplier: 'Healthcare Inc' },
    { id: 3, item: 'Antibiotics', category: 'Medication', quantity: 300, reorderLevel: 200, supplier: 'PharmaCorp' },
    { id: 4, item: 'X-Ray Film', category: 'Radiology', quantity: 150, reorderLevel: 100, supplier: 'Imaging Solutions' }
  ]);

  const getLowStockItems = () => inventory.filter(item => item.quantity <= item.reorderLevel);

  try {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Inventory Management</h2>
          <button className="btn-primary">
            <div className="icon-package-plus text-lg inline mr-2"></div>Add Item
          </button>
        </div>
        
        {getLowStockItems().length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <div className="icon-alert-triangle text-xl text-red-600"></div>
              <p className="text-red-800 font-medium">{getLowStockItems().length} items are low in stock</p>
            </div>
          </div>
        )}

        <div className="card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Item</th>
                  <th className="text-left py-3 px-4">Category</th>
                  <th className="text-left py-3 px-4">Quantity</th>
                  <th className="text-left py-3 px-4">Reorder Level</th>
                  <th className="text-left py-3 px-4">Supplier</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map(item => (
                  <tr key={item.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">{item.item}</td>
                    <td className="py-3 px-4">{item.category}</td>
                    <td className="py-3 px-4">
                      <span className={item.quantity <= item.reorderLevel ? 'text-red-600 font-bold' : ''}>
                        {item.quantity}
                      </span>
                    </td>
                    <td className="py-3 px-4">{item.reorderLevel}</td>
                    <td className="py-3 px-4">{item.supplier}</td>
                    <td className="py-3 px-4">
                      <button className="text-blue-600 hover:text-blue-800 mr-2">
                        <div className="icon-pencil text-lg"></div>
                      </button>
                      <button className="text-green-600 hover:text-green-800">
                        <div className="icon-package-check text-lg"></div>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('InventoryManagement error:', error);
    return null;
  }
}
