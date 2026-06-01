import { ImportComponents } from './components/ImportComponents';
import { CustomizeComponents } from './components/CustomizeComponents';
import { CopyPasteBlocks } from './components/CopyPasteBlocks';
import { useId, useState } from 'react';
import { SfTextarea } from '@storefront-ui/react';

function Intro() {
  const labelId = useId();
  const [rating, setRating] = useState(0);

  return (
    <div className="my-6 w-10/12 m-auto">
      <h1 className="typography-headline-2 text-center text-green-700">
        Welcome to Storefront UI React playground
      </h1>
      <p className="typography-text-lg text-center my-6 font-bold">
        Fast, accessible, and fully customizable components built for
        e-commerce.
      </p>
      <ImportComponents />
      <CustomizeComponents />
      <CopyPasteBlocks />
      <p className="typography-text-lg text-center my-6 font-semibold">
        New Storefront UI 2.5 Base component SfTextarea is here 🎉
      </p>
      <label>
        <span className="typography-text-sm font-medium cursor-not-allowed text-disabled-900">
          Description
        </span>
        <SfTextarea
          placeholder="Write something about yourself..."
          className="w-full !bg-disabled-100 !ring-disabled-300 !ring-1"
        />
      </label>
      <div className="flex justify-between mt-0.5">
        <div>
          <p className="typography-text-xs text-disabled-500">
            Do not include personal or financial information.
          </p>
        </div>
      </div>
      <p className="typography-text-lg text-center mt-6 font-semibold">
        Feel free to delete it all and start building your own UI 😉
      </p>
    </div>
  );
}

export default Intro;
