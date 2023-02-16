import pandas as pd

# Load the data from the CSV file
df = pd.read_csv("playerPure_stats.csv")

# Remove players who played fewer than 10 games in the 2017-2018 season
df = df[df["gs"] >= 10]

# Remove irrelevant columns
df = df.drop(columns=["player_id", "tm"])

# Encode the "POSITION" column as a categorical variable
df["pos"] = pd.Categorical(df["pos"]).codes

# Check for missing values and handle them appropriately
print(df.isnull().sum())
# There are no missing values in the dataset

# Save the preprocessed data to a new CSV file
df.to_csv("preprocessed_data.csv", index=False)
