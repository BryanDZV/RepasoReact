function Contar() {
  /* Contador 
  -recorro una lista y voy contando cuanto aparece cada elemento
  -[pan, leche, pan, huevo, pan, leche]->{pan: 3, leche: 2, huevo: 1}
  1.creao un objeto vacio para ir guardando los elementos y su cantidad tiene que ser un objeto porque no sabemos cuantas claves vamos a tener
  2.recorro la lista y voy agregando cada elemnto al objeto
  3si ya exite el elemento en el objeto le sumo 1 sino lo agrego co valor 1
  
  
  */

  const lista = ["pan", "leche", "pan", "huevo", "pan", "leche"];
  const conteo: Record<string, number> = {};

  for (const item of lista) {
    conteo[item] = (conteo[item] ?? 0) + 1;
  }

  return;
}

export default Contar;
