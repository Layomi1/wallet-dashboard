import { type FC, useState } from "react";
import { Flex, Table, Box, Button } from "@chakra-ui/react";
import dropdownIcon from "~/assets/images/dropdown.png";
import { transactions } from "~/data/transaction";
import { SidebarProps } from "~/types";

const TableComponent: FC<SidebarProps> = ({ transaction }) => {
  const isCredit = transaction.amount >= 0;
  const formatedDate = new Date(transaction.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });

  const [sortDate, setSortDate] = useState<"asc" | "desc">("asc");
  transactions;

  return (
    <Table.Root size={"lg"} border="none">
      <Table.Header bg={"transparent"} fontSize={"13px"}>
        <Table.Row textAlign={"left"} border="none">
          <Table.Cell textAlign={"left"} htmlWidth="85%">
            <Table.ColumnHeader
              display={"flex"}
              alignItems={"center"}
              gap={4}
              textAlign={"left"}
            >
              Date
              <Box px={"6px"} py={"9px"}>
                <img src={dropdownIcon} alt="dropdown icon" />
              </Box>
            </Table.ColumnHeader>
          </Table.Cell>

          <Table.Cell>
            <Table.ColumnHeader
              display={"flex"}
              alignItems={"center"}
              textAlign={"left"}
            >
              Remarks
              <Box px={"6px"} py={"9px"}>
                <img src={dropdownIcon} alt="dropdown icon" />
              </Box>
            </Table.ColumnHeader>
          </Table.Cell>

          <Table.Cell>
            <Table.ColumnHeader
              display={"flex"}
              alignItems={"center"}
              textAlign={"left"}
            >
              Amount
              <Box px={"6px"} py={"9px"}>
                <img src={dropdownIcon} alt="dropdown icon" />
              </Box>
            </Table.ColumnHeader>
          </Table.Cell>

          <Table.Cell>
            <Table.ColumnHeader
              display={"flex"}
              flexDirection={"row"}
              alignItems={"center"}
              textAlign={"left"}
            >
              Currency
              <Button
                px={"6px"}
                py={"9px"}
                variant="outline"
                bg="transparent"
                border={"none"}
              >
                <img src={dropdownIcon} alt="dropdown icon" />
              </Button>
            </Table.ColumnHeader>
          </Table.Cell>

          <Table.Cell>
            <Table.ColumnHeader
              display={"flex"}
              alignItems={"center"}
              textAlign={"left"}
            >
              Type
              <Box px={"6px"} py={"9px"}>
                <img src={dropdownIcon} alt="dropdown icon" />
              </Box>
            </Table.ColumnHeader>
          </Table.Cell>
        </Table.Row>
      </Table.Header>

      <Table.Body textAlign={"left"} fontSize={"15px"} whiteSpace={"nowrap"}>
        {transactions.map((item) => (
          <Table.Row key={item.id} border="none">
            <Table.Cell
              htmlWidth="85%"
              borderBottom={"1px solid rgba(27, 37, 40, .2)"}
              textAlign={"left"}
            >
              {formatedDate}
            </Table.Cell>
            <Table.Cell
              htmlWidth="20%"
              borderBottom={"1px solid rgba(27, 37, 40, .2)"}
            >
              {item.remark}
            </Table.Cell>
            <Table.Cell
              borderBottom={"1px solid rgba(27, 37, 40, .2)"}
              textAlign={"left"}
            >
              {isCredit ? "+" : ""}${Math.abs(item.amount).toFixed(2)}
            </Table.Cell>
            <Table.Cell
              htmlWidth="20%"
              borderBottom={"1px solid rgba(27, 37, 40, .2)"}
              textAlign={"left"}
            >
              {item.currency}
            </Table.Cell>
            <Table.Cell textAlign={"left"}>
              <Flex
                as="span"
                bg={"#3e73831a"}
                py={1}
                px={2}
                borderRadius={"16px"}
                alignItems={"center"}
                gap={"7px"}
              >
                <Box
                  bg={item.type === "Credit" ? "#087A2E" : "#C6381B"}
                  w={"6px"}
                  h={"6px"}
                  borderRadius={"50%"}
                ></Box>
                <Box fontWeight={"medium"} fontSize={"15px"}>
                  {item.type}
                </Box>
              </Flex>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
};

export default TableComponent;
