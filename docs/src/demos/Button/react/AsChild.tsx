import Button from '@cypress-design/react-button'

export default function AsChild() {
  return (
    // With `asChild`, Button styles its only child instead of rendering its
    // own element. Pass a router link, such as React Router's <Link to="/runs">,
    // the same way as this <a>.
    <Button asChild variant="outline-indigo">
      <a href="#runs">Button</a>
    </Button>
  )
}
