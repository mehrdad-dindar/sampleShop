import './App.css'
import ProductCard from "./components/ProductCard.jsx";

export default function App() {

    return (
        <>
            <div className={"grid grid-cols-1s sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"}>
                <ProductCard name={"Chrono S-Series Watch"} isPremium={true} inStock={false} />
                <ProductCard/>
                <ProductCard inStock={false} />
                <ProductCard/>
                <ProductCard/>
            </div>
        </>
    )
}