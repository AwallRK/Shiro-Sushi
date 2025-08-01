export default function ItemList ({item}) {
    return (
        <div>
            <h1>Name :{item.name}</h1>
            <h1>Description: {item.description}</h1>
            <h1>Price: {item.price}</h1>
            <h1>imgUrl: {item.imgUrl}</h1>
            <h1>authorId: {item.authorId}</h1>
            <h1>categoryId: {item.categoryId}</h1>
          </div>
    )
}