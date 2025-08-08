import { type FC } from "react";
import { VStack, Tabs, Box } from "@chakra-ui/react";
import { SidebarProps } from "~/types";

import { sidebarItems } from "~/data/siderbar";

const Sidebar: FC<SidebarProps> = ({ collapse, activeTab, setActiveTab }) => {
  return (
    <Tabs.Root
      value={activeTab}
      onValueChange={(value) => setActiveTab}
      orientation="vertical"
    >
      <Tabs.List>
        <Box>
          {sidebarItems.map((item) => (
            <Tabs.Trigger
              key={item.value}
              value={item.value}
              w={{ sm: "54px", md: "full" }}
            >
              {collapse ? "item.alias" : "item.label"}
            </Tabs.Trigger>
          ))}
        </Box>
      </Tabs.List>
    </Tabs.Root>
  );
};

export default Sidebar;
