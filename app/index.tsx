import ThemeText from "@/components/ThemeText";
import { globalStyles } from "@/styles/global-styles";
import { View } from "react-native";

const Calculator = () => {
  return (
    <View style={globalStyles.calculatorContainer} >
      <ThemeText variant="h1" >50 x 500</ThemeText>
      <ThemeText variant="h2" >250</ThemeText>
    </View>
  );
}

export default Calculator


