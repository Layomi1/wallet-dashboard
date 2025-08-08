import { type FC } from "react";
import {
  Box,
  Button,
  Text,
  Flex,
  IconButton,
  AvatarGroup,
  Avatar,
  Tabs,
} from "@chakra-ui/react";
import { IoIosMore } from "react-icons/io";
import dropdownIcon from "~/assets/images/dropdown.png";
import Noah from "~/assets/images/user_1.png";
import Lima from "~/assets/images/user_2.svg";
import Lisa from "~/assets/images/user_3.png";
import Eva from "~/assets/images/user_4.png";
import TableComponent from "~/components/table";

import Summary from "~/components/summary";

const Details: FC = () => {
  return (
    <Box py={7} minH={"100vh"}>
      <Flex alignItems={"center"} justifyContent={"space-between"}>
        <Flex alignItems={"center"} gap={4} mb={7}>
          <Flex alignItems={"center"} gap={1}>
            <Text fontWeight={"bold"} fontSize={"3xl"} mr={1}>
              Wallet Ledger
            </Text>
            <Box px={"6px"} py={"9px"}>
              <img src={dropdownIcon} alt="dropdown icon" />
            </Box>
          </Flex>

          <IconButton
            aria-label="Call support"
            rounded={"16px"}
            variant={"outline"}
            bg={"rgba(52, 97, 111, 0.09)"}
            px={2}
            py={1}
            display={"flex"}
            alignItems={"center"}
            justifyContent={"center"}
          >
            <Box
              w={"10px"}
              h={"10px"}
              border={"1px solid #000"}
              borderRadius={"50%"}
              bg={"#087A2E"}
            ></Box>
            <Text fontSize={"15px"} fontWeight={"medium"}>
              {" "}
              Active
            </Text>
          </IconButton>
        </Flex>
        <Flex alignItems={"center"} gap={3}>
          <Button
            borderRadius={"16px"}
            bg={"#4B8B9F"}
            color={"hsla(180, 20%, 1%, 0.2)"}
            fontWeight={"medium"}
          >
            Share
          </Button>
          <Box
            display={"gris"}
            placeItems={"center"}
            border={"1px solid #49656E"}
            borderRadius={"full"}
            p={"10px"}
          >
            <IoIosMore color={"#1B2528"} />
          </Box>
        </Flex>
      </Flex>

      <Flex alignItems={"center"} gap={4} mb={7}>
        <AvatarGroup gap="0" spaceX="-3" size="lg">
          <Avatar.Root>
            <Avatar.Fallback name="Lima" />
            <Avatar.Image src={Lima} />
          </Avatar.Root>

          <Avatar.Root>
            <Avatar.Fallback name="Eva" />
            <Avatar.Image src={Eva} />
          </Avatar.Root>

          <Avatar.Root>
            <Avatar.Fallback name="Lisa" />
            <Avatar.Image src={Lisa} />
          </Avatar.Root>
          <Avatar.Root>
            <Avatar.Fallback name="Noah" />
            <Avatar.Image src={Noah} />
          </Avatar.Root>
        </AvatarGroup>
        <Text fontSize={"15px"} color={"#15272d9e"}>
          Ava, Liam, Noah +12 others
        </Text>
      </Flex>

      <Tabs.Root defaultValue="overview">
        <Tabs.List mb={7}>
          <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
          <Tabs.Trigger value="transactions">Transactions</Tabs.Trigger>
        </Tabs.List>

        <Summary />

        <Tabs.Content value="overview">
          <TableComponent />
        </Tabs.Content>
        <Tabs.Content value="transactions">
          See yout Transaction details
        </Tabs.Content>
      </Tabs.Root>
    </Box>
  );
};

export default Details;
