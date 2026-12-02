import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { Card } from './Card'

type Props = { children: ReactNode }
type State = { gagal: boolean }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { gagal: false }

  static getDerivedStateFromError(): State {
    return { gagal: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Gagal memuat bagian halaman', error, info.componentStack)
  }

  render(): ReactNode {
    if (this.state.gagal) {
      return (
        <Card
          judul="Bagian ini gagal dimuat"
          state="error"
          pesanGagal="Aplikasi mungkin baru saja diperbarui. Muat ulang halaman untuk mengambil versi terbaru."
          onCobaLagi={() => window.location.reload()}
        />
      )
    }
    return this.props.children
  }
}
