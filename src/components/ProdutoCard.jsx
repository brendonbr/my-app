
export default function ProdutoCard({ produto }) {
  
  const src = produto.imgUrl || produto.img;
  
  return (
    <div className="rounded-xl border p-4 text-center">
      {src && <img src={src} loading="lazy" alt={produto.titulo} className="w-full h-48 object-cover rounded-lg mb-3" />}
      <h3 className="font-semibold text-4xl">{produto.titulo}</h3>
      <p className=" text-gray-600 mt-2">{produto.descricao}</p>
      <p className="mt-4 font-medium text-2xl">R$ {Number(produto.preco).toFixed(2)}</p>
    
    </div>
  );
}
