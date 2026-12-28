import Typography from '@mui/material/Typography'

type UnderConstructionProps = {
  title: string
}

export function UnderConstruction({ title }: UnderConstructionProps) {
  return (
    <>
      <Typography variant="h5" component="h1" gutterBottom>
        {title}
      </Typography>
      <Typography color="text.secondary">準備中</Typography>
    </>
  )
}
