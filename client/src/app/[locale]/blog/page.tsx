import { Blog } from "@/components/layout/blogPage/Blog";
import { Main } from "@/components/layout/shared/Main";

export default function BlogPage() {
  return (
    <>
      <>
        <Main
          title={`Alfaleads Network\nNewsroom`}
          actionTextHighlight="Inside the market."
          actionText="With those who drive it"
        />
      </>

      <>
        <Blog />
      </>
    </>
  );
}
