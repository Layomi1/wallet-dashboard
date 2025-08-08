import { type FC } from "react";
import { Flex, Box } from "@chakra-ui/react";
import Logo from "~/assets/images/logo.svg";
import Icon from "~/assets/images/Icon.png";
import Avatar from "~/assets/images/avatar.svg";

import { CiSearch } from "react-icons/ci";
import { IoMenuOutline } from "react-icons/io5";

const Header: FC = () => {
  return (
    <Flex alignItems={"center"} justifyContent={"space-between"} py={4}>
      <Flex alignItems={"center"} gap={1}>
        <Box>
          <IoMenuOutline color={"1B2528"} />
        </Box>
        <Box>
          <img src={Logo} alt="logo" />
        </Box>
      </Flex>
      <Flex alignItems={"center"}>
        <Flex alignItems={"center"} gap={2} mr={5}>
          <input type="text" name="search" id="search" />
          <CiSearch />
        </Flex>
        <Box mr={"11px"}>
          <img src={Icon} alt="icon" />
        </Box>
        <Box>
          <img src={Avatar} alt="user" />
        </Box>
      </Flex>
    </Flex>
  );
};

export default Header;
