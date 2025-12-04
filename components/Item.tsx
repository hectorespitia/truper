import axios from 'axios';
import {useState, useEffect} from 'react';
import { StyleSheet, Text, View, Dimensions, Image, TouchableOpacity } from 'react-native';

const styles = StyleSheet.create({
    
    containerPokemon:{
      marginTop:10,
    },
    avatar:{
        borderColor:'black',
        width: Dimensions.get('screen').width * 0.5,
        height:100,
    }
  
  })

const Item = ({pokemon, showPokemon}) =>{

    const [id, setId]=useState('');
    const [weight, setWeight]=useState('');
    const [height, setHeight]=useState('');
    const [avatar, setAvatar]=useState('');

    const getData = () => {
        axios.get(pokemon.url).then(response => {

            setId(response.data.id)
            setWeight(response.data.weight);
            setHeight(response.data.height);
            setAvatar(response.data.sprites.front_default);

            console.log(response.data.sprites.front_default);
      
        })
        .catch(error => {
        // Handle error
        console.error('Error fetching data:', error);
        });
    }

    useEffect(()=>{
        getData();
    }, [])

    const openPokemon =()=>{
        showPokemon(pokemon);
    }


    return (<View style={styles.containerPokemon}>
        <TouchableOpacity onPress={openPokemon}>
        <Image source={{uri:avatar}} style={styles.avatar}/>
        <Text>ID:{id}</Text>
        <Text>Nombre: {pokemon.name}</Text>
        <Text>Peso: {weight}</Text>
        <Text>Altura: {height}</Text>
        </TouchableOpacity>
      </View>)
 
}

export default Item;