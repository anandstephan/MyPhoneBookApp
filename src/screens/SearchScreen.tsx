import { useEffect, useState } from "react"
import { View,Text, StyleSheet, ScrollView, FlatList, Image,TextInput } from "react-native"
import { getItem } from "../utilites/storage"
import Card from "./components/Card"

const SearchScreen = () =>{
const [list,setList] = useState([])
console.log(list)
useEffect(()=>{
    (async function getData(){
 
       const res = await getItem('contact')
       console.log(res)
       setList(res)
    })()
},[])



return <View style={styles.container}>
    {/* <ScrollView>
        {list.map(item => <Card item={item}/>)}
    </ScrollView> */}
    <View>
        <TextInput
        placeholder="Search Contact"
        placeholderTextColor={'#FFF'}
        style={styles.txtInput}
        />
    </View>
    <FlatList
    data={list}
    renderItem={({item}) => <Card item={item}/>}

    />

</View>
}

export default SearchScreen
const styles = StyleSheet.create({
     container:{
        flex:1,
        backgroundColor:"#000"
    },
   
    txtInput:{
        borderWidth:1,
        borderColor:"#FFFFFF",
        marginVertical:'10%',
        padding:10,
        margin:10,
        borderRadius:20
    }
})
