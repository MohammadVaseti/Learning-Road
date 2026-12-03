interface IProductsProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const Bag = async (props: IProductsProps) => {
  const { id } = await props.params;

  console.log(id);

  return (
    <>
      <h1>Bag</h1>
    </>
  );
};

export default Bag;
