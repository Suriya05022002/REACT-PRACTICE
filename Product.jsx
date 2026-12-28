
// Task 03 – Props
// Beginner
// - Folder: 03-PROPS
// - File 1: App.jsx
// - File 2: Product.jsx
// Property	Value
// Product Name	Laptop
// Price	45000
// Brand	HP
// Category	Electronics
export default function Product(props)
{
    return(
    <>
    <h1>Name:{props.name}</h1>

    <h1>Qualification :{props.qualification}</h1>
       <h5>Age: {props.age}</h5>

    </>)
}
