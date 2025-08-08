import { type FC } from "react";
import { Box, Flex, Text } from "@chakra-ui/react";
import { IoIosMore } from "react-icons/io";
import { SummaryCardProps } from "~/types";

const SummaryCard: FC<SummaryCardProps> = ({ title, amount, rate }) => {
  const formattedAmount = amount.toFixed();
  return (
    <Box bg={"#3e73831a"} w={"223px"} h={"158px"} p={7} borderRadius={"20px"}>
      <Flex
        mb={4}
        w={"full"}
        alignItems={"center"}
        justifyContent={"space-between"}
      >
        <Text color={"#1B2528"} fontWeight={"bold"} fontSize={"17px"}>
          {title}
        </Text>
        <IoIosMore color={"#1B2528"} />
      </Flex>
      <Text color={"#1B2528"} fontWeight={"bold"} fontSize={"34px"} mb={1}>
        $ {formattedAmount}
      </Text>
      <Text color={"#3E7383"} fontSize={"13px"} fontWeight={"medium"}>
        {rate}%
      </Text>
    </Box>
  );
};

export default SummaryCard;
