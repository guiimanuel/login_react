import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {Image} from 'react-native';
import { StyleSheet, Text, TextInput, View, Button, onChangeText, text, showAlert} from 'react-native';

{/* Tela01   */}
export default function Tela1() {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Image
      style={styles.avatar}
      source={require('./assets/avatar.png')}
      />


    {/* Email   */}
    <View style={styles.contEmail}>
      <Text style={styles.email}>
        Email
      </Text>
      <TextInput
        style={styles.inputemail}
        onChangeText={onChangeText}
        value={text}
        placeholder='Digite seu email'
      />
    </View>

    {/* Senha   */}
    <View  style={styles.contSenha} >
      <Text style={styles.senha}>
        Senha
      </Text>
      <TextInput
        style={styles.inputsenha}
        onChangeText={onChangeText}
        value={text}
        placeholder='Digite sua senha'
      />
      </View>

    {/* Botoes  */}
    <View  style={styles.btlogar} >
      <Button
        title="Logar"
        onPress={() => showAlert('Botao logar pressionado')}
      />
    </View>

    <View style={styles.btcadastrar}>
      <Button
        title="Cadastre-se"
        onPress={() => showAlert('Botao cadastrar pressionado')}
      />
    </View>

    <View style={styles.esqSenha}>
        <Text>
          Esqueci minha senha
        </Text>
    </View>

    </View>
  );
}

{/* Tela02   */}
export function Tela2(){
  return(
  <View style={styles.container}>
      <StatusBar style="auto" />
      

  <View style={styles.contTitulo}>
    <Text style={styles.titulo}>
      Cadastro
    </Text>
  </View>

    {/* Nome   */}
    <View style={styles.contNome}>
      <Text style={styles.nome}>
        Nome
      </Text>
      <TextInput
        style={styles.inputNome}
        onChangeText={onChangeText}
        value={text}
        placeholder='Digite seu nome'
      />
    </View>
  
    {/* Email   */}
    <View style={styles.contEmail}>
      <Text style={styles.email}>
        Email
      </Text>
      <TextInput
        style={styles.inputemail}
        onChangeText={onChangeText}
        value={text}
        placeholder='Digite seu email'
      />
    </View>

    {/* Senha   */}
    <View  style={styles.contSenha} >
      <Text style={styles.senha}>
        Senha
      </Text>
      <TextInput
        style={styles.inputsenha}
        onChangeText={onChangeText}
        value={text}
        placeholder='Digite sua senha'
      />
      </View>

    {/* Botoes  */}
    <View style={styles.btcadastrar}>
      <Button
        title="Cadastrar"
        onPress={() => showAlert('Botao cadastrar pressionado')}
      />
    </View>

  </View>
  );
}

  {/* Tela03   */}
  export function Tela3(){
    return(
      <View style={styles.container}>
        <StatusBar style="auto" />
        
      <View style={styles.contTitulo}>
        <Text style={styles.titulo}>
          Esqueci minha senha
        </Text>
      </View>
        
    {/* Email   */}
    <View style={styles.contEmail}>
      <Text style={styles.email}>
        Email
      </Text>
      <TextInput
        style={styles.inputemail}
        onChangeText={onChangeText}
        value={text}
        placeholder='Digite seu email'
      />
    </View>
      
    
    <View style={styles.btenviar}>
      <Button
        title="Enviar"
        onPress={() => showAlert('Botao enviar pressionado')}
      />
    </View>
    </View>
    );
  }


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f1f1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar:{
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'flex-start',
    borderRadius:50
  },
  contNome:{
    display:'flex',
    gap:5
  },
  inputNome:{
    borderWidth: 1,
    padding: 10,
    width: 330,
    marginBottom:15
  },
  contEmail:{
    display:'flex',
    gap:5
  },
  inputemail:{
    borderWidth: 1,
    padding: 10,
    width: 330,
    marginBottom:15
  },
  contSenha:{
    display:'flex',
    gap:5
  },
  inputsenha: {
    borderWidth: 1,
    padding: 10,
    width: 330,
    marginBottom:15
  },
  btlogar:{
    width:330,
    height:50,
    marginTop:10
  },
  btcadastrar:{
    width:330,
    height:50
  },
  esqSenha:{
    marginTop:10
  },
  contTitulo:{
    backgroundColor:'#0099ff',
    display:'flex',
    alignItems:'center',
    justifyContent:'center',
    width:400,
    height:100,
    marginBottom:100,
    borderRadius:40
  },
  titulo:{
    fontSize:30,
    fontWeight:"bold"
  },
  btenviar:{
    width:330,
    height:50,
    marginTop:10
  }
});
