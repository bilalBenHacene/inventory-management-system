import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const TotalCards = ({ title, content, bg, option }) => {
  return (
    <Card className={`text-white text-center w-[18rem] ${bg}`}>
      <CardHeader>
        <CardTitle className="capitalize">{title}</CardTitle>
      </CardHeader>
      <CardContent className={`font-bold ${option}`}>{content}</CardContent>
    </Card>
  );
};

export default TotalCards;
