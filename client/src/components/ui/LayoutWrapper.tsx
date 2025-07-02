import styles from '@/styles/ui/layoutWrapper.module.scss'

interface LayoutWrappeProps {
  children: React.ReactNode
}

export const LayoutWrapper = ({children}: LayoutWrappeProps) => {
  return (
    <div className={styles.layoutWrapper}>
      {children}
    </div>
  )
}