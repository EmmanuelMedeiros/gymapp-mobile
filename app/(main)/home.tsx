import AppText from "@/components/appText.component";
import Container from "@/components/container.component";

export default function HomeScreen() {
  return (
    <Container>
      <AppText
        content="LOGADO"
        textProps={{
          style: { textAlign: 'center' }
        }}
      />
    </Container>
  )
}