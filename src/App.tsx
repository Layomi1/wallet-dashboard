import { Box, Grid } from "@chakra-ui/react";
import Header from "./components/header";
import Sidebar from "./components/sidebar";
import Main from "./components/main";
import "./index.css";

function App() {
  return (
    <Box minH={"100vh"} w={"full"} px={12}>
      <Header />
      <Grid templateColumns={"repeat(2, minmax(320px, auto))"} gap={12}>
        <Sidebar />
        <Main />
      </Grid>
    </Box>
  );
}

export default App;
