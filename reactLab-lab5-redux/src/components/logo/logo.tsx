import { Link } from 'react-router-dom';
import { AppRoute } from '../../const';

type LogoProps = {
  className?: string;
  imgClassName?: string;
  width?: number;
  height?: number;
};

function Logo({
  className = 'header__logo-link',
  imgClassName = 'header__logo',
  width = 81,
  height = 41,
}: LogoProps): React.JSX.Element {
  return (
    <Link className={className} to={AppRoute.Root}>
      <img
        className={imgClassName}
        src="/img/logo.svg"
        alt="Rent service logo"
        width={width}
        height={height}
      />
    </Link>
  );
}

export { Logo };
