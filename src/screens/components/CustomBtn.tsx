import { Pressable ,StyleSheet,Text,View} from "react-native"

interface Props{
    title:String;
    onPressHandler:Function;
}
const CustomBtn = ({title,onPressHandler}:Props) =>{
return <Pressable onPress={onPressHandler}>
    <View style={styles.container}>
    <Text style={styles.txtStyle}>{title}</Text>
    </View>
</Pressable>
}

export default CustomBtn

const styles = StyleSheet.create({
    container:{
        justifyContent:"center",
        alignItems:"center",
        marginVertical:20,
        borderWidth:2,
        borderColor:"#FFF",
        padding:20,
        margin:20,
        marginHorizontal:70,
        borderRadius:50
    },
    txtStyle:{
        color:"#FFF",
        fontSize:25
    }
})