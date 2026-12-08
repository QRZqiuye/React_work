// Step06_Item.tsx
type ItemProps = {
    text: string;
}

function Step06_Item( {text}: ItemProps ){
    return (
        <li>
            {text}
        </li>
    );
}

export default Step06_Item;