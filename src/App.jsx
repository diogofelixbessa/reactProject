import Header from './components/Header/Header.jsx';
import CoreConcepts from './components/CoreConcepts.jsx';
import Examples from './components/Examples.jsx';
function App() {
  return (
    // Caso vc não queria esta div - que no caso seria nescessario pois você não pode retornar mais de duas variaveis: "header, main"
    // Voce pode importar o Fragment ou no React mais atual colocar a tag vazia "<> </>""
    <div>
      <Header />
      <main>
        <CoreConcepts />
        <Examples />
      </main>
    </div>
  );
}

export default App;
