import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Props {
  icon: React.ReactNode
  title: string
  description?: string
  children: React.ReactNode
}

export default function FormSection({
  icon,
  title,
  description,
  children,
}: Props) {
  return (
    <Card className="rounded-2xl">
      <CardHeader className="space-y-1">
        <CardTitle className="flex items-center gap-2 text-lg">
          {icon}
          {title}
        </CardTitle>
        {description && (
          <p className="text-sm text-muted-foreground">
            {description}
          </p>
        )}
      </CardHeader>

      <CardContent className="space-y-6">
        {children}
      </CardContent>
    </Card>
  )
}
