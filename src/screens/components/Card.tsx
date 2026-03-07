import {View,Image,StyleSheet,Text, Pressable} from 'react-native'
import call from 'react-native-phone-call'

const Card = ({item}:any) =>{
const onPressHandler = async (number:string) =>{
    console.log("Number",number)
    try {
        await call({
  number: number, // String value with the number to call
  prompt: false, // Optional boolean property. Determines if the user should be prompted prior to the call 
  skipCanOpen: true // Skip the canOpenURL check
})        
    } catch (error) {
    console.log("Error",error)      
    }

}


    return <View style={styles.cardContainer}>
            <View style={styles.innerCardContainer}>
            <Image
            source={{uri:"https://images.unsplash.com/photo-1511367461989-f85a21fda167?q=80&w=2231&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}}
            width={50}
            height={50}
            style={styles.img}
            />
            <Text style={styles.txtStyle}>{item.name}</Text>
            </View>
            <Pressable onPress={()=>onPressHandler(item.phone)}>
            <View style={styles.innerCardContainer}>
            <Text style={styles.txtStyle}>{item.phone}</Text>
            <Text style={styles.txtStyle}>{item.email}</Text>
            </View>
            </Pressable>


    </View>
}

export default Card

const styles = StyleSheet.create({
     txtStyle:{
        color:"#FFF",
        fontSize:20
    },
    cardContainer:{
        backgroundColor:"#7F00FF",
        marginVertical:10,
        borderRadius:10,
        padding:10,
        margin:10
    },
    img:{
        borderRadius:100
    },
    innerCardContainer:{
        flexDirection:"row",
        justifyContent:"space-between",
        alignItems:'center'
    },
})