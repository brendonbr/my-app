import { useRef, useState } from "react";
import Card from "./components/ProdutoCard";

function App() {
  const [produtos, setProdutos] = useState([
    { titulo: "Titulo 1", descricao: "Texto", preco: "149.99", img: "produtos/p_1.jpg" },
  ]);

  // form state
  const [novoProduto, setNovoProduto] = useState({
    titulo: "",
    descricao: "",
    preco: "",
    img: "",       
    imgName: "",   
    imgUrl: "",    
  });

 
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "img" && files?.[0]) {
      const file = files[0];

     
      if (novoProduto.imgUrl) {
        URL.revokeObjectURL(novoProduto.imgUrl);
      }

      const url = URL.createObjectURL(file);

      setNovoProduto((prev) => ({
        ...prev,
        img: file.name,        
        imgName: file.name,    
        imgUrl: url,           
      }));
    } else {
      setNovoProduto((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!novoProduto.titulo || !novoProduto.descricao || !novoProduto.preco || !novoProduto.img) {
      alert("Preencha todos os campos!");
      return;
    }

    setProdutos((prev) => [...prev, novoProduto]);

    setNovoProduto({
      titulo: "",
      descricao: "",
      preco: "",
      img: "",
      imgName: "",
      imgUrl: "",
    });

    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <main className="p-20">
      <h1 className="text-blue-900 text-5xl mb-8">Lista de Produtos</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-12 gap-6 mb-12">
        <div className="col-span-3">
          <label htmlFor="titulo">Titulo</label>
          <input
            name="titulo"
            id="titulo"
            type="text"
            value={novoProduto.titulo}
            onChange={handleChange}
            className="w-full rounded border border-gray-300 bg-gray-100 py-2 px-3"
          />
        </div>

        <div className="col-span-4">
          <label htmlFor="descricao">Descrição</label>
          <textarea
            name="descricao"
            id="descricao"
            rows={3}
            value={novoProduto.descricao}
            onChange={handleChange}
            className="w-full rounded border border-gray-300 bg-gray-100 py-2 px-3"
          />
        </div>

        <div className="col-span-2">
          <label htmlFor="preco">Preço</label>
          <input
            name="preco"
            id="preco"
            type="number"
            step="0.01"
            value={novoProduto.preco}
            onChange={handleChange}
            className="w-full rounded border border-gray-300 bg-gray-100 py-2 px-3"
          />
        </div>

        <div className="col-span-2">
          <label htmlFor="img">Imagem</label>
          <input
            ref={fileInputRef}
            name="img"
            id="img"
            type="file"
            accept="image/*"
            onChange={handleChange}
            className="w-full rounded border border-gray-300 bg-gray-100 py-2 px-3"
          />
          {novoProduto.imgName && (
            <p className="text-sm text-gray-600 mt-1">Arquivo: {novoProduto.imgName}</p>
          )}
        </div>

        <div className="col-span-1 flex items-end">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          >
            Adicionar
          </button>
        </div>
      </form>

      <div className="grid grid-cols-4 gap-4">
        {produtos.map((produto, index) => (
          <div key={index} className="col-span-1">
            <Card produto={produto} />
          </div>
        ))}
      </div>
    </main>
  );
}

export default App;
