"""Application settings loaded from environment variables or `.env`."""

from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    heather_env: str = "development"
    heather_secret_key: str = "dev-secret-change-me"
    heather_db_path: Path = Path("./data/heather.db")
    heather_data_dir: Path = Path("./data")
    heather_checkpoint_dir: Path = Path("./checkpoints")
    heather_api_host: str = "127.0.0.1"
    heather_api_port: int = 8000
    heather_web_origin: str = "http://localhost:5173"


settings = Settings()
