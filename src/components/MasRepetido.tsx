function MasRepetido() {
  /*
    1 crea un objeto para contar las apariciones
    2 recorre las lista y contar las apariciones de cada elemento
    3 encontrar el elemento con mas apariciones
    4 devolver el que tenga mas apariciones
    5empate devolver el primero que aparezca en la lista
    6vacio devolver null
     */
  const lista = ["pan", "leche", "leche"];
  const conteo: Record<string, number> = {};

  for (const item of lista) {
    conteo[item] = (conteo[item] ?? 0) + 1;
  }

  let maximo = 0;
  let masRepetido: string | null = null;

  for (const [item, veces] of Object.entries(conteo)) {
    if (veces > maximo) {
      maximo = veces;
      masRepetido = item;
    }
  }

  if (masRepetido === null) return null;

  return (
    <div>
      Más repetido: {masRepetido} ({maximo})
    </div>
  );
}

export default MasRepetido;
