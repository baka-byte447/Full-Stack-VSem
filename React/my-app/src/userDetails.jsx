import ProfileImage from "./ProfileImage"

export default function UserDetails({ details ={name:'', city:''},imgDetails}) {
    const obj = details
    const imgProps = {img:details.img, imgAlt:details.imgAlt}
    return (
      <>
        <ProfileImage {...imgProps}/>
        <p>{obj.name}</p>
        <p>{obj.city}</p>
      </>
    )
}
