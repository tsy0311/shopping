import "./index.css";
import mobileIcon from "../../images/categories/mobile.svg";
import smartWatchIcon from "../../images/categories/smart-watch.svg";
import tabletIcon from "../../images/categories/tablet.svg";
import laptopIcon from "../../images/categories/laptop.svg";
import earphonesIcon from "../../images/categories/earphones.svg";
import mobileCoverIcon from "../../images/categories/mobile-cover.svg";

const categories = [
    {
        id: 1,
        name: "Mobile",
        image: mobileIcon,
    },
    {
        id: 2,
        name: "Smart Watch",
        image: smartWatchIcon,
    },
    {
        id: 3,
        name: "Tablet",
        image: tabletIcon,
    },
    {
        id: 4,
        name: "Laptop",
        image: laptopIcon,
    },
    {
        id: 5,
        name: "Earphones",
        image: earphonesIcon,
    },
    {
        id: 6,
        name: "Mobile Cover",
        image: mobileCoverIcon,
    },
]
function Categories() {
    return (  
        <ul className="categories">
            {categories.map(category =>(
                <li key={category.id}>
                    <div className="image-container">
                        <img src={category.image}/>
                    </div>
                    <div className='title'>{category.name}</div>
                </li>
            )
            )}
        </ul>
    );
}

export default Categories;