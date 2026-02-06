import { Link } from "expo-router"
import { Pressable, StyleSheet } from "react-native"
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import { Text, View } from "react-native"

export default function Calculation() {
  return <>
    <View style={style.box_title}>
      <Text style={style.text_title}>Income</Text>
      <SimpleLineIcons name="settings" size={24} color="black" />
    </View>
    <Text style={style.text_income}>Rp. 400,000</Text>
    <Link href='/' asChild>
      <Pressable style={style.btn_detail}>
        <Text style={style.text_detail}>View Detail</Text>
      </Pressable>
    </Link>
  </>
}

const style = StyleSheet.create({
  box_title: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '15%',
    borderBottomWidth: 2,
    marginHorizontal: 30,
    marginVertical: 20,
    borderStyle: 'dashed'
  },
  text_title: {
    fontSize: 25,
    fontWeight: 700
  },
  text_income: {
    marginTop: 50,
    fontSize: 50,
    fontWeight: 800,
    textAlign: 'center'
  },
  btn_detail: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 40,
    width: '95%',
    height: '15%',
    marginVertical: 40,
    marginHorizontal: '2.5%',
    backgroundColor: '#000000'
  },
  text_detail: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 500
  }
})
