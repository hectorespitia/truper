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
    },
    namePokemon:{
        fontSize:20,
    },
    containerAvatar:{
        flexDirection:'row',
        justifyContent:'space-between',

    },
    moves:{
        fontWeight: 'bold',
        fontSize:20,
        color:'black',
    }

  
  })

const Pokemon = ({pokemon, showPokemon}) =>{

    const [id, setId]=useState('');
    const [weight, setWeight]=useState('');
    const [height, setHeight]=useState('');
    const [avatar, setAvatar]=useState('');
    const [avatarBack, setAvatarBack]=useState('');
    const [moves, setMoves]=useState([]);

    const getData = () => {
        axios.get(pokemon.url).then(response => {

            setId(response.data.id)
            setWeight(response.data.weight);
            setHeight(response.data.height);
            setAvatar(response.data.sprites.front_default);
            setAvatarBack(response.data.sprites.back_default)
            //setMoves(response.data.moves);

            console.log("Moves"+response.data.moves.length);

            const movimientos=[];

            for(let i=0; i<response.data.moves.length; i++){
                //console.log('Move '+response.data.moves[i].move.name);
                movimientos.push(response.data.moves[i].move.name);
            }
            setMoves(movimientos);
        })
        .catch(error => {
        // Handle error
        console.error('Error fetching data:', error);
        });
    }

    useEffect(()=>{
        getData();
    }, [])

    const regresar = () =>{
        showPokemon(true);
    }


    return (<View style={styles.containerPokemon}>
        <TouchableOpacity onPress={regresar}><Text>X</Text></TouchableOpacity>
        <View style={styles.containerAvatar}>
            <Image source={{uri:avatar}} style={styles.avatar}/>
            <Image source={{uri:avatarBack}} style={styles.avatar}/>
        </View>
        <View style={styles.namePokemon}>
            <Text>ID:{id}</Text>
            <Text>Nombre: {pokemon.name}</Text>
        </View>
        <Text>Peso: {weight}</Text>
        <Text>Altura: {height}</Text>

        <View>
            <Text style={styles.moves}>Movimientos</Text>
            {moves.map((move, ind)=><Text key={ind}>{move}</Text>)}
        </View>

      </View>)
 
}

export default Pokemon;