import chefClaudeLogo from "../assets/chef-claude-icon.png";

export default function Header() {
  return (
    <header className="header">
      <img src={chefClaudeLogo} alt="chef claude icon"/>
      <h1>Chef Claude</h1>
    </header>
  )
}