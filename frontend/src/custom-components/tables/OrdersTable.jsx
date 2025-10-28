import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const OrdersTable = ({ orders }) => {
  return (
    <Table className="bg-gray-100 w-full mt-5 mx-auto">
      <TableHeader>
        <TableRow>
          <TableHead className="w-[12rem] ">User name</TableHead>
          <TableHead className="w-[12rem] ">Product name</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Qty</TableHead>
          <TableHead>Total</TableHead>
          <TableHead>Date</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order, index) => (
          <TableRow className="cursor-pointer" key={index}>
            <TableCell className="font-semibold text-green-700">
              {order?.user}
            </TableCell>
            <TableCell className="font-semibold text-black">
              {order.productName}
            </TableCell>
            <TableCell className="text-xs md:text-sm">
              {order.categoryName}
            </TableCell>

            <TableCell className="text-xs md:text-sm font-semibold">
              {`${order.qty}`}
            </TableCell>
            <TableCell className={`text-xs md:text-sm font-bold text-red-500`}>
              {`${order.totalPrice.toFixed(2)} $`}
            </TableCell>
            <TableCell>{order.orderDate}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default OrdersTable;
