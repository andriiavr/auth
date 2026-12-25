import s from "./IconButton.module.css"

export default function IconButton({children = null, onClick = () => null, ...otherProps}) {
    return (
        <button className={s.button} onClick={onClick} {...otherProps}>
            {children}
        </button>
    )
}