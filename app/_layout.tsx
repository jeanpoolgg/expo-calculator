import CalculatorButton from '@/components/CalculatorButton';
import { Colors } from '@/constants/Colors';
import { globalStyles } from '@/styles/global-styles';
import { useFonts } from 'expo-font';
import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";

const RootLayout = () => {

  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    return null;
  }

  return (
    <View style={{ backgroundColor: Colors.background, flex: 1 }} >
      <Slot />
      <StatusBar style="light" />

      <View style={globalStyles.row}>
        <CalculatorButton
          label='C'
          blackText
          color={Colors.lightGray}
          onPress={() => console.log('C')}
        />
        <CalculatorButton
          label='+/-'
          blackText
          color={Colors.lightGray}
          onPress={() => console.log('+/-')}
        />
        <CalculatorButton
          label='del'
          blackText
          color={Colors.lightGray}
          onPress={() => console.log('del')}
        />
        <CalculatorButton
          label='÷'
          color={Colors.orange}
          onPress={() => console.log('÷')}
        />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton
          label='7'
          blackText
          color={Colors.lightGray}
          onPress={() => console.log('7')}
        />
        <CalculatorButton
          label='8'
          blackText
          color={Colors.lightGray}
          onPress={() => console.log('8')}
        />
        <CalculatorButton
          label='9'
          blackText
          color={Colors.lightGray}
          onPress={() => console.log('9')}
        />
        <CalculatorButton
          label='x'
          color={Colors.orange}
          onPress={() => console.log('x')}
        />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton
          label='4'
          blackText
          color={Colors.lightGray}
          onPress={() => console.log('4')}
        />
        <CalculatorButton
          label='5'
          blackText
          color={Colors.lightGray}
          onPress={() => console.log('5')}
        />
        <CalculatorButton
          label='6'
          blackText
          color={Colors.lightGray}
          onPress={() => console.log('6')}
        />
        <CalculatorButton
          label='-'
          color={Colors.orange}
          onPress={() => console.log('-')}
        />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton
          label='1'
          blackText
          color={Colors.lightGray}
          onPress={() => console.log('1')}
        />
        <CalculatorButton
          label='2'
          blackText
          color={Colors.lightGray}
          onPress={() => console.log('2')}
        />
        <CalculatorButton
          label='3'
          blackText
          color={Colors.lightGray}
          onPress={() => console.log('3')}
        />
        <CalculatorButton
          label='+'
          color={Colors.orange}
          onPress={() => console.log('+')}
        />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton
          doubleSize
          label='0'
          blackText
          color={Colors.lightGray}
          onPress={() => console.log('0')}
        />
        <CalculatorButton
          label='.'
          blackText
          color={Colors.lightGray}
          onPress={() => console.log('.')}
        />
        <CalculatorButton
          label='+'
          color={Colors.orange}
          onPress={() => console.log('=')}
        />
      </View>
    </View>
  )
}

export default RootLayout