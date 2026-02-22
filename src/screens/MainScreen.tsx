import { useNavigation } from "@react-navigation/native"
import { View,Text, Pressable, StyleSheet, Image } from "react-native"
import CustomBtn from "./components/CustomBtn"

const MainScreen = () =>{

    const navigation = useNavigation()
return <View style={styles.container}>
            <Image
            source={{uri:"https://plus.unsplash.com/premium_photo-1673463876287-13c16606973c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGNvbnRhY3RzfGVufDB8fDB8fHww"}}
            style={styles.img}
            />
            <Text style={styles.txtStyle}>Memory Relaxer</Text>
            <CustomBtn title="Add" onPressHandler={()=>{
                navigation.navigate("Add")
            }}/>
            <CustomBtn title="Search" onPressHandler={()=>{
                navigation.navigate("Search")
            }}/>
</View>
}

export default MainScreen

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:"#000"
    },
    img:{
        borderWidth:2,
        // borderColor:"red",
        marginHorizontal:'25%',
        marginVertical:'20%',
        height:200,
        width:200,
        borderRadius:100,
        justifyContent:"center",
        alignContent:"center"
    },
    txtStyle:{
        color:"#FFF",
        textAlign:"center",
        fontSize:30,
        fontWeight:"bold"
    }
})