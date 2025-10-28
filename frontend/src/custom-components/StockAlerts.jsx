import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ChevronsDown, CircleAlert, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const StockAlerts = ({ title, desc, alertType }) => {
  // alert type:
  //   * 1:out of stock
  //   * 2:low of stock
  //   * 3:top selling
  const alertStyle = {
    out: "!text-red-500 border-red-800 bg-red-50 ",
    low: "!text-orange-500 orange-red-800 bg-orange-100",
    top: "!text-blue-500 orange-blue-800 bg-blue-100",
  };
  return (
    <Alert
      className={
        alertType === 1
          ? alertStyle.out
          : alertType === 2
          ? alertStyle.low
          : alertStyle.top
      }
    >
      {/* {icon} */}
      {alertType === 1 ? (
        <CircleAlert className={`${alertStyle.out} h-3 animate-ping`} />
      ) : alertType === 2 ? (
        <ChevronsDown className={`${alertStyle.low} animate-bounce`} />
      ) : (
        <Star className={`${alertStyle.top} animate-spin`} />
      )}

      <AlertTitle className="capitalize font-bold ">{title}</AlertTitle>
      <AlertDescription>
        {desc.length == 0 ? (
          "No products found."
        ) : (
          <ul className="list-inside list-decimal text-sm space-y-2 mt-3">
            {alertType !== 3
              ? desc.map((item) => (
                  <li key={item._id}>
                    <span className="font-bold">
                      {item?.name}
                      {alertType === 2 && (
                        <span className="text-xs italic text-orange-900 font-light mx-2">{`(${item?.stock} left)`}</span>
                      )}
                    </span>
                    {alertType === 1 && (
                      <Badge
                        variant="destructive"
                        className={" mx-1 font-normal"}
                      >
                        {item?.supplierID?.name}
                      </Badge>
                    )}
                    {alertType === 2 && (
                      <Badge className={" mx-1 font-normal bg-orange-500"}>
                        {item?.supplierID?.name}
                      </Badge>
                    )}
                    <Badge
                      variant="outline"
                      className="text-xs italic text-black font-light"
                    >
                      {item?.categoryID?.categoryName}
                    </Badge>
                  </li>
                ))
              : desc.map((item) => (
                  <li key={item.productID}>
                    <Badge
                      variant="outline"
                      className={" mx-1 font-bold text-blue-900"}
                    >
                      {item?.name}
                    </Badge>
                    <Badge className={" mx-1 font-normal bg-blue-900"}>
                      {`${item?.totalRevenue}$`}
                    </Badge>
                  </li>
                ))}

            {/* <li>Ensure sufficient funds</li>
            <li>Verify billing address</li> */}
          </ul>
        )}
      </AlertDescription>
    </Alert>
  );
};

export default StockAlerts;
