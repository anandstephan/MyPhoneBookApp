import AsyncStorage from "@react-native-async-storage/async-storage"

export const addItem = async (key:string,val:Object) =>{
    try {
    const previouseItem = await getItem(key)
    const itemList = [previouseItem,val]
    await AsyncStorage.setItem(key,JSON.stringify(itemList))
    return "Add Item Successfully"        
    } catch (error) {
        console.error("My Error",error)
    }

}


export const getItem = async (key:string) =>{
  const result =   await AsyncStorage.getItem(key)
  return JSON.parse(result)
}