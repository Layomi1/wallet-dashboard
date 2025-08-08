import { type FC } from "react";
import { Flex, Box, Text } from "@chakra-ui/react";
import SummaryCard from "./summary-card";

const Summary: FC = () => {
  return (
    <Box>
      <Text fontWeight={"bild"} fontSize={"xl"} mb={4}>
        Summary
      </Text>
      <Flex alignItems={"center"} gap={7} color={"#1B2528"}>
        <SummaryCard title="Total Balance" amount={0} rate={+5} />
        <SummaryCard title="Total Credits" amount={7890} rate={+3} />
        <SummaryCard title="Total Debits" amount={4455} rate={-2} />
        <SummaryCard title="Transactions" amount={150} rate={+20} />
      </Flex>
    </Box>
  );
};

export default Summary;
