export function handleEachItemEdit(arr, editedIndex) {
  console.log(arr, editedIndex);
}

export function handleEachItemDelete(array, goneIndex) {
  //   console.log(array);
  //   console.log(goneIndex);

  return array.filter(function (item, index, arr) {
    return index !== goneIndex;
  });
}
