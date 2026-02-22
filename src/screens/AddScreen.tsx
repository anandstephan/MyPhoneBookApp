import { View,TextInput, StyleSheet, Image, ScrollView, Alert } from "react-native"
import CustomBtn from "./components/CustomBtn"
import { useState } from "react"
import { addItem } from "../utilites/storage"
import { v4 as uuidv4 } from 'uuid';
const AddScreen = () =>{
const [name,setName]=useState('')
const [email,setEmail]=useState('')
const [phone,setPhone]=useState('')

const onSubmitHandler = async () =>{
    const obj = {
        id:Date.now(),
        name,
        email,
        phone
    }
    await addItem('contact',obj)
    Alert.alert("Congrats","You Contaced Saved Successfully")
    setName("")
    setEmail("")
    setPhone("")

}

return         <View style={styles.container}>
            <ScrollView>
        <Image
        source={{uri:"https://images.unsplash.com/photo-1640951613773-54706e06851d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHVzZXJ8ZW58MHx8MHx8fDA%3D"}}
        style={styles.img}
        />

        <View style={styles.inputContainer}>
        <TextInput
        style={styles.input}
        placeholder="Enter Your Name"
        placeholderTextColor={'#FFF'}
        onChangeText={txt => setName(txt)}
        value={name}
        />
        </View>
        <View style={styles.inputContainer}>
        <TextInput
        style={styles.input}
        placeholder="Enter Your Email"
        placeholderTextColor={'#FFF'}
          onChangeText={txt => setEmail(txt)}
        value={email}
        />
        </View>
            <View style={styles.inputContainer}>
        <TextInput
        style={styles.input}
        placeholder="Enter Your Phone Number"
        placeholderTextColor={'#FFF'}
        keyboardType="phone-pad"
          onChangeText={txt => setPhone(txt)}
        value={phone}
        />
        </View>
        <CustomBtn title="SAVE" onPressHandler={onSubmitHandler}/>
                </ScrollView>
</View>
//   </ScrollView>
}

export default AddScreen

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
    },
    input:{
        padding:10,
        margin:10,
        fontSize:20,
        color:"#FFF"
    },
    inputContainer:{
        borderWidth:2,
        borderColor:"#7F00FF",
        width:'70%',
        borderRadius:20,
        marginHorizontal:'15%',
        marginVertical:10
    }
})